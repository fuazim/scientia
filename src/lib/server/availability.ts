import { getSupabaseAdmin } from './supabase.server.js';

export interface AvailabilityResult {
    available: boolean;
    availableUnits: number;
    requestedUnits: number;
    unavailableDates: string[];
}

export interface AvailabilityInput {
    roomTypeId: string;
    checkIn: Date;
    checkOut: Date;
    requestedUnits?: number;
}

interface InventoryItem {
    date: string;
    available_units: number;
}

interface BookingItem {
    check_in: string;
    check_out: string;
}

/**
 * Check room availability for a date range.
 */
export async function checkAvailability(input: AvailabilityInput): Promise<AvailabilityResult> {
    const supabase = getSupabaseAdmin();
    const requestedUnits = input.requestedUnits ?? 1;

    // Generate date range
    const dates: string[] = [];
    const currentDate = new Date(input.checkIn);
    const endDate = new Date(input.checkOut);

    while (currentDate < endDate) {
        dates.push(currentDate.toISOString().split('T')[0]);
        currentDate.setDate(currentDate.getDate() + 1);
    }

    if (dates.length === 0) {
        throw new Error('Invalid date range');
    }

    // Get inventory for all dates
    const { data: inventory, error } = await supabase
        .from('room_inventory')
        .select('date, available_units')
        .eq('room_type_id', input.roomTypeId)
        .in('date', dates);

    if (error) {
        throw new Error('Failed to check availability');
    }

    const typedInventory = (inventory ?? []) as InventoryItem[];

    // Create a map of date to available units
    const inventoryMap = new Map<string, number>();
    for (const item of typedInventory) {
        inventoryMap.set(item.date, item.available_units);
    }

    // Check existing bookings for overlapping dates
    const { data: existingBookings } = await supabase
        .from('bookings')
        .select('check_in, check_out')
        .eq('room_type_id', input.roomTypeId)
        .neq('status', 'cancelled')
        .lte('check_in', input.checkOut.toISOString().split('T')[0])
        .gte('check_out', input.checkIn.toISOString().split('T')[0]);

    const typedBookings = (existingBookings ?? []) as BookingItem[];

    // Count bookings per date
    const bookingsPerDate = new Map<string, number>();
    for (const booking of typedBookings) {
        const bookingStart = new Date(booking.check_in);
        const bookingEnd = new Date(booking.check_out);
        const bookingDate = new Date(bookingStart);

        while (bookingDate < bookingEnd) {
            const dateStr = bookingDate.toISOString().split('T')[0];
            bookingsPerDate.set(dateStr, (bookingsPerDate.get(dateStr) ?? 0) + 1);
            bookingDate.setDate(bookingDate.getDate() + 1);
        }
    }

    // Check availability for each date
    const unavailableDates: string[] = [];
    let minAvailable = Infinity;

    for (const date of dates) {
        const inventoryUnits = inventoryMap.get(date) ?? 0;
        const bookedUnits = bookingsPerDate.get(date) ?? 0;
        const available = inventoryUnits - bookedUnits;

        if (available < requestedUnits) {
            unavailableDates.push(date);
        }

        minAvailable = Math.min(minAvailable, available);
    }

    return {
        available: unavailableDates.length === 0 && minAvailable >= requestedUnits,
        availableUnits: Math.max(0, minAvailable),
        requestedUnits,
        unavailableDates
    };
}

/**
 * Get room availability for a specific month/date range.
 */
export async function getRoomAvailability(
    roomTypeId: string,
    startDate: Date,
    endDate: Date
): Promise<Map<string, number>> {
    const supabase = getSupabaseAdmin();

    const { data: inventory } = await supabase
        .from('room_inventory')
        .select('date, available_units')
        .eq('room_type_id', roomTypeId)
        .gte('date', startDate.toISOString().split('T')[0])
        .lte('date', endDate.toISOString().split('T')[0]);

    const typedInventory = (inventory ?? []) as InventoryItem[];

    const result = new Map<string, number>();
    for (const item of typedInventory) {
        result.set(item.date, item.available_units);
    }

    return result;
}
