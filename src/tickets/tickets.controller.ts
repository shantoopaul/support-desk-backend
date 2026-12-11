import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import type { Payload, Priority, Status } from './ticket.interface.js';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketService: TicketsService) {}

  @Get()
  findAll(
    @Query('status') status?: Status,
    @Query('priority') priority?: Priority,
  ) {
    return this.ticketService.findAll(status, priority);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ticketService.findOne(id);
  }

  @Post()
  create(@Body() payload: Payload) {
    return this.ticketService.create(payload);
  }
}
