import { Module } from '@nestjs/common';
import { I18nModule, I18nJsonLoader, AcceptLanguageResolver } from 'nestjs-i18n';
import { join } from 'path';

@Module({
  imports: [
    I18nModule.forRoot({
      fallbackLanguage: 'en',
      loader: I18nJsonLoader,
      loaderOptions: {
        path: join(__dirname, '../../src/locales'),
      },
      resolvers: [{ use: AcceptLanguageResolver, options: { fallback: 'en' } }],
    }),
  ],
  exports: [I18nModule],
})
export class CustomI18nModule {}
