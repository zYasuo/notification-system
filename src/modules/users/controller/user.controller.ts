import { Controller, Delete, HttpCode, HttpStatus, Inject, Param, Post } from "@nestjs/common";
import { USER_SERVICE } from "../tokens/user.tokens";
import type { IUserService } from "../services/interfaces/user-service.interface";

@Controller("users")
export class UserController {
    constructor(
        @Inject(USER_SERVICE)
        private readonly userService: IUserService
    ) {}

    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    async delete(@Param("id") id: string): Promise<{ message: string }> {
        await this.userService.delete(id);
        return { message: "User deleted successfully" };
    }
}
