import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET || 'SECRET_KEY_KAMU', // Samakan key secret-nya
        });
    }

    async validate(payload: any) {
        // KOREKSI: Mengubah payload.sub menjadi payload.id agar req.user terisi dengan benar
        return {
            userId: payload.id,
            email: payload.email,
            role: payload.role
        };
    }
}