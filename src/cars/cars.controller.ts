import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasepipePipe } from 'src/core/pipes/uppercasepipe/uppercasepipe.pipe';
import * as carEntity from 'src/core/models/car.entity';


@Controller('cars')
export class CarsController {
    
    //Esto es inyeccion de dependencias, por que el controller depende del servicio
    constructor(private carsService: CarsService) {}
    @Get()
      findAllCars(): any {
        return this.carsService.getAllCars();
    }

    // localhost:3000/cars/2
    // NEST & Angular --> Pipes
    // 2025-01-01: 
    @Get(':id')
    getCarById(@Param('id', ParseIntPipe) id: number){
        return this.carsService.getCarById(id);
    }

    @Post()
    createCar(@Body() body: carEntity.CreateCar): carEntity.Car {
        const result = this.carsService.createCar(body);
        return result;
    }
    
    @Patch(':id')
    updateCar(@Param('id', ParseIntPipe) id: number, @Body() updateCarDto: carEntity.UpdateCar) {
        return this.carsService.updateCar(id, updateCarDto);
    }


    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number): string {
        this.carsService.deleteCar(id);
        return `Car with id ${id} deleted`;
    }


}
