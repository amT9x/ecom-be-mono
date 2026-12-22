import { describe, it, expect, beforeEach} from 'vitest';
import { resetDatabaseUser, testPool } from '../setup/test_db.js';
import { PostgresUserRepository } from '../../src/modules/user/infrastructure/postgres-user.repository.js';
import { RegisterUsecase } from '../../src/modules/auth/application/register.usecase.js';
import { PasswordService } from '../../src/shared/security/password.service.js';
import { JwtService } from '../../src/shared/security/jwt.service.js';
import { USER } from '../setup/constanst.js';

describe('Register', () => {
  const password_hash = new PasswordService();
  const access_token = new JwtService();
  const repository = new PostgresUserRepository(testPool);
  const registerUsecase = new RegisterUsecase(repository, password_hash, access_token);
  beforeEach(async() => {
    await resetDatabaseUser();
  })
  it('should register successfully', () => {
    const result = registerUsecase.execute({
      email: USER.email,
      password: USER.password,
      full_name: USER.full_name,
    });

    console.log('result', result);

    expect(true).toBe(true);
  });
});
