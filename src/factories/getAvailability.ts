export class Availability {
  static toGetAvailability(time: Date): string {
    const hour = time.toLocaleString("default", {
      hour: "numeric",
    });

    const minutes = time.toLocaleString("default", {
      minute: "numeric",
    });

    return `${hour}:${minutes}`;
  }
}
