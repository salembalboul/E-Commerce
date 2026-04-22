import { Module } from "@nestjs/common";
import { AppModule } from "src/app.module";
import { AuthenticationGuard, AuthorizationGuard } from ".";

@Module({
  imports: [AppModule], 
  providers: [
    AuthenticationGuard,
    AuthorizationGuard
  ],
  exports: [
    AuthenticationGuard,
    AuthorizationGuard
  ]
})
export class AuthModule {}