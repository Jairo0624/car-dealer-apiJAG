import { Injectable, NotFoundException, Patch } from '@nestjs/common';
import { Car, CreateCar, UpdateCar } from 'src/core/models/car.entity';

@Injectable()
export class CarsService {
/**
 * Singleton
 * Inyeccion de dependencias
 * const cars = new CarsService() // No se hace esto, se hace a traves de NestJS
 */

private cars : Car[] = [
        {id: 1,
        name: "Toyota",
        model: 2025,
        description: "Model X",
        },
        {id: 2,
        name: "Mazda",
        model: 2025,
        description: "Model Y",
        },
        {
        id: 3,
        name: "Honda",
        model: 2025,
        description: "Mazda 6E",
        }

    ];

    getAllCars(): Car[] {
        return this.cars;
    }

    getCarById(id: number): Car {
        const car = this.cars.find(car => car.id === id);
        if (!car) throw new NotFoundException(`Car with id ${id} not found`); 
        return car;
    }

    createCar(car: CreateCar): Car {
        //Obtenemos el ultimo id
        //Crear un arreglo de ids
        const ids = this.cars.map(car => car.id); // [1, 2, 3, ...]
        const nextId = Math.max(...ids) + 1; // ... 1, 2, 3] => 3 + 1 = 4
        const newCar: Car = {
            id: nextId,
            ...car
        };
        this.cars.push(newCar);
        return newCar;
    }

    
    updateCar(id: number, updateCarDto: UpdateCar): Car {
        let carDB = this.getCarById(id);

        this.cars = this.cars.map(car => {
            if (car.id === id) {
                carDB = { ...carDB, ...updateCarDto, id};
                return carDB;
            }
            return car;
        });
        return carDB;
    }

    deleteCar(id: number): void {
        this.getCarById(id);
        this.cars = this.cars.filter(car => car.id !== id);
    }

}
