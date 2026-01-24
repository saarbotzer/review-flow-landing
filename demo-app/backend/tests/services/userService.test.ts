import { UserService } from '../../src/services/userService';

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      const users = await userService.getAllUsers();
      expect(users).toHaveLength(2);
      expect(users[0]).toHaveProperty('id');
      expect(users[0]).toHaveProperty('name');
      expect(users[0]).toHaveProperty('email');
    });
  });

  describe('getUserById', () => {
    it('should return user when found', async () => {
      const user = await userService.getUserById('1');
      expect(user).toBeDefined();
      expect(user?.id).toBe('1');
    });

    it('should return undefined when user not found', async () => {
      const user = await userService.getUserById('999');
      expect(user).toBeUndefined();
    });
  });

  describe('createUser', () => {
    it('should create a new user', async () => {
      const newUser = await userService.createUser({
        name: 'Test User',
        email: 'test@example.com',
      });

      expect(newUser).toHaveProperty('id');
      expect(newUser.name).toBe('Test User');
      expect(newUser.email).toBe('test@example.com');
    });
  });
});
