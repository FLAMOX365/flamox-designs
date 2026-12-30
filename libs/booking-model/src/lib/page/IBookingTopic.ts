/**
 * A reason for an appointment.
 *
 * @public
 */
export interface IBookingTopic {
    /** The value of the choice. */
    readonly id: string;
    readonly name: string;
    /** Own words of the organization about the topic. */
    readonly description: string | null;
    readonly durationMinutes: number;
    /** Whether the advisor visits the customer. */
    readonly atCustomer: boolean;
    /** The name of the location, only when the page offers several. */
    readonly locationName: string | null;
    /** Whether the organization confirms the appointment first. */
    readonly requiresConfirmation: boolean;
}
