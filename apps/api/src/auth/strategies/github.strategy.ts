import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-github2';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    super({
      clientID: configService.get('GITHUB_CLIENT_ID'),
      clientSecret: configService.get('GITHUB_CLIENT_SECRET'),
      callbackURL: configService.get('GITHUB_CALLBACK_URL'),
      scope: ['user:email'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any): Promise<any> {
    const { id, emails, displayName, photos } = profile;
    const [firstName, ...lastNameParts] = displayName.split(' ');

    const user = await this.authService.validateOAuthUser(
      {
        id,
        email: emails[0].value,
        firstName,
        lastName: lastNameParts.join(' '),
        avatar: photos[0]?.value,
      },
      'github',
    );

    return user;
  }
}
