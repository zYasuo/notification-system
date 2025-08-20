import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength } from "class-validator";

export class LoginDTO {
    @IsEmail({}, { message: "Email deve ser um endereço de email válido" })
    @IsNotEmpty({ message: "Email é obrigatório" })
    @MaxLength(255, { message: "Email não pode ter mais de 255 caracteres" })
    email!: string;

    @IsString({ message: "Senha deve ser uma string" })
    @IsNotEmpty({ message: "Senha é obrigatória" })
    @MinLength(6, { message: "Senha deve ter pelo menos 6 caracteres" })
    @MaxLength(128, { message: "Senha não pode ter mais de 128 caracteres" })
    password!: string;
}
