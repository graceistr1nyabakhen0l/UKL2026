import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // @Global() membuat modul ini bisa langsung dipakai di modul lain tanpa perlu di-import berulang kali
@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class PrismaModule { }