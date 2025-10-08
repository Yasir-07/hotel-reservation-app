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

  getReservationByID(id: number): Reservation | undefined{
    return this.reservations.find(item => item.id === id);
  }

  addReservation(reservation: Reservation): void{
    this.reservations.push(reservation);
    localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }

  deleteReservation(id: number): void{
    let idx = this.reservations.findIndex(item => item.id === id);
    this.reservations.splice(idx, 1);
    localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }

  updateReservation(updatedReservation : Reservation) : void{
    let idx = this.reservations.findIndex(item => item.id === updatedReservation.id);
    this.reservations[idx] = updatedReservation;
    localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }

}
