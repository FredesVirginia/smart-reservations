import { Hold } from 'src/holds/entity/hold.entity';
import { Reservation } from 'src/reservationns/entity/reservation.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

 
 @OneToMany(()=> Reservation , reservation => reservation.user)
 reservations: Reservation[]

 @OneToMany(()=> Hold , hold => hold.user)

}
