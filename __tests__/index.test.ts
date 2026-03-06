import axios from 'axios';
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { jest, describe, beforeAll, beforeEach, afterAll, expect, test } from '@jest/globals';

// We mock axios so we don't hit the real Trello API during tests
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Trello MCP Server Basic Tests', () => {
    let originalEnv: NodeJS.ProcessEnv;

    beforeAll(() => {
        // Save original process environment for restoration after tests
        originalEnv = process.env;
    });

    beforeEach(() => {
        // Clear mocks and reset environment before each test
        jest.clearAllMocks();
        process.env = { ...originalEnv };
    });

    afterAll(() => {
        // Restore the original environment
        process.env = originalEnv;
    });

    test('Server requires TRELLO_API_KEY and TRELLO_API_TOKEN', async () => {
        delete process.env.TRELLO_API_KEY;
        delete process.env.TRELLO_API_TOKEN;

        const mockExit = jest.spyOn(process, 'exit').mockImplementation((() => {
            throw new Error('process.exit() was called');
        }) as any);
        const mockConsoleError = jest.spyOn(console, 'error').mockImplementation(() => { });

        try {
            await import(`../index.ts?bust=${Date.now()}`);
            expect(true).toBe(false);
        } catch (error: any) {
            expect(mockConsoleError).toHaveBeenCalledWith("TRELLO_API_KEY and TRELLO_API_TOKEN environment variables must be defined");
            expect(mockExit).toHaveBeenCalledWith(1);
            expect(error.message).toBe("process.exit() was called");
        } finally {
            mockExit.mockRestore();
            mockConsoleError.mockRestore();
        }
    });
});
