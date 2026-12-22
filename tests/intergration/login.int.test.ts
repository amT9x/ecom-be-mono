import { describe, it, expect, beforeEach } from "vitest";
import { resetDatabase, resetDatabaseUser, testPool } from "../setup/test_db.js";
import { PasswordService } from '../../src/shared/security/password.service.js';
import { JwtService } from '../../src/shared/security/jwt.service.js';
import { PostgresRefreshTokenRepository } from '../../src/modules/auth/infrastructure/postgres-refresh-token.repository.js';
import { PostgresUserRepository } from '../../src/modules/user/infrastructure/postgres-user.repository.js';
import { LoginUseCase } from '../../src/modules/auth/application/login.usecase.js';
import { USER } from '../setup/constanst.js';
import { seedUser } from '../setup/seed-test.js';

describe("Login", () => {
  let loginUsecase: LoginUseCase;
  beforeEach( async () => {
    await resetDatabaseUser();
    const password_hash = new PasswordService();
    const jwttoken = new JwtService();
    const repositoryUser = new PostgresUserRepository(testPool);
    const repositoryRefreshToken = new PostgresRefreshTokenRepository(testPool);
    loginUsecase = new LoginUseCase(
      repositoryUser,
      password_hash,
      jwttoken,
      repositoryRefreshToken,
    );
    await seedUser(testPool, USER.id, USER.email, USER.password, USER.full_name);
  });

  it("should login successfully", async () => {
    const result = await loginUsecase.execute({
      email: USER.email,
      password: USER.password
    })

    expect(result.access_token).toBeDefined();
    expect(typeof result.access_token).toBe('string');
    expect(result.access_token.length).toBeGreaterThan(0);
  });
});
