// src/employees/dto/update-employee.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeDto } from './create-employee.dto.js';

// PartialType use panna, ellaa fields-um optional aagidum (Update-ku thevai)
export class UpdateEmployeeDto extends PartialType(CreateEmployeeDto) {}