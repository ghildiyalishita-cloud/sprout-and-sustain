import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // This is the "Magic Line" that allows your frontend to talk to your backend
  app.enableCors(); 
  
  // We change 3000 to 3001 so it doesn't fight with the frontend later
  await app.listen(3001); 
}
bootstrap();