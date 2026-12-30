/**
 * The texts about an agreed or requested appointment.
 *
 * @private
 */
export interface IAppointmentConfirmation {
    readonly title: string;
    readonly text: string;
    readonly day: string;
    readonly period: string;
    readonly clock: string;
    /** Position of the hands on a twelve hour face. */
    readonly clockValue: number;
    readonly badge: string;
    readonly badgeVariant: 'success' | 'warning' | 'neutral' | 'danger';
}
