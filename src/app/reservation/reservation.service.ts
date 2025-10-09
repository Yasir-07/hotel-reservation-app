import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private reservations: Reservation[] = [];

  constructor(){
    let savedReservations = localStorage.getItem("reservations");
    this.reservations = savedReservations ? JSON.parse(savedReservations) : [];

  }
  
  getReservations(): Reservation[]{
    return this.reservations;
  }

  getReservationByID(id: string): Reservation | undefined{
    return this.reservations.find(item => item.id === id);
  }

  addReservation(reservation: Reservation): void{
    reservation.id = Date.now().toString();
    this.reservations.push(reservation);
    localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }

  deleteReservation(id: string): void{
    let idx = this.reservations.findIndex(item => item.id === id);
    this.reservations.splice(idx, 1);
    localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }

  updateReservation(id: string, updatedReservation : Reservation) : void{
    let idx = this.reservations.findIndex(item => item.id === id);
    this.reservations[idx] = updatedReservation;
    localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }

}
