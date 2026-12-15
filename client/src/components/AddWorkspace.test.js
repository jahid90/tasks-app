import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import AddWorkspace from './AddWorkspace';

jest.mock('axios');
jest.mock('uuid', () => ({
    v4: () => 'test-uuid-1234',
}));

describe('AddWorkspace', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders workspace name, description inputs, and submit button', () => {
        render(<AddWorkspace />);

        expect(screen.getByLabelText(/workspace name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument();
    });

    test('does not submit when both name and description are empty', () => {
        render(<AddWorkspace />);

        fireEvent.click(screen.getByRole('button', { name: /create/i }));

        expect(axios.post).not.toHaveBeenCalled();
    });

    test('submits workspace payload and resets form fields', async () => {
        axios.post.mockResolvedValueOnce({ status: 201 });
        render(<AddWorkspace />);

        const nameInput = screen.getByLabelText(/workspace name/i);
        const descInput = screen.getByLabelText(/description/i);

        fireEvent.change(nameInput, { target: { value: 'Engineering' } });
        fireEvent.change(descInput, { target: { value: 'Core team tasks' } });
        fireEvent.click(screen.getByRole('button', { name: /create/i }));

        await waitFor(() => {
            expect(axios.post).toHaveBeenCalledTimes(1);
        });

        expect(axios.post).toHaveBeenCalledWith('https://tasks.jahiduls.mint/api/workspace', {
            uuid: 'test-uuid-1234',
            name: 'Engineering',
            description: 'Core team tasks',
        });

        await waitFor(() => {
            expect(nameInput.value).toBe('');
            expect(descInput.value).toBe('');
        });
    });

    test('allows submitting with only name provided', async () => {
        axios.post.mockResolvedValueOnce({ status: 201 });
        render(<AddWorkspace />);

        const nameInput = screen.getByLabelText(/workspace name/i);
        fireEvent.change(nameInput, { target: { value: 'Personal' } });
        fireEvent.click(screen.getByRole('button', { name: /create/i }));

        await waitFor(() => {
            expect(axios.post).toHaveBeenCalledWith('https://tasks.jahiduls.mint/api/workspace', {
                uuid: 'test-uuid-1234',
                name: 'Personal',
                description: '',
            });
        });

        await waitFor(() => {
            expect(nameInput.value).toBe('');
        });
    });

    test('allows submitting with only description provided', async () => {
        axios.post.mockResolvedValueOnce({ status: 201 });
        render(<AddWorkspace />);

        const descInput = screen.getByLabelText(/description/i);
        fireEvent.change(descInput, { target: { value: 'Backlog items' } });
        fireEvent.click(screen.getByRole('button', { name: /create/i }));

        await waitFor(() => {
            expect(axios.post).toHaveBeenCalledWith('https://tasks.jahiduls.mint/api/workspace', {
                uuid: 'test-uuid-1234',
                name: '',
                description: 'Backlog items',
            });
        });

        await waitFor(() => {
            expect(descInput.value).toBe('');
        });
    });
});
