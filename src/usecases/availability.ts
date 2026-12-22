import { DateTime } from "luxon";
import { timetable } from "./timetable.js";
import prisma from "../lib/prisma.js";
import ResponseHandler from "../utils/response-handler.js";

export default class AvailabilityUsecase {
  public async list(day: string, stylistId: string) {
    const timetableMapping = timetable.map((t) => t.time);
    
    // FIX: Mesmo colocando um dia e um id de um profissional onde não deveria ter agendamentos,
    // ainda sim aparece um horário ;-;
    const bookings = await prisma.appointment.findMany({
      select: {
        schedule: {
          select: {
            time: true,
          },
        },
      },
      where: {
        stylist_id: stylistId,
        schedule: {
          day: day,
        },
      },
    });

    console.log("LISTA DE BOOKINGS - [BOOKINGS LIST]: ", bookings);

    return ResponseHandler.toSuccess(200, bookings);
  }
}
