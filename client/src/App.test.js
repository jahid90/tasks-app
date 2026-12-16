import { render, screen } from '@testing-library/react';
import App from './App';

describe('App integration', () => {
    test('renders tasks heading, create workspace form, and workspaces list', () => {
        render(<App />);

        expect(screen.getByRole('heading', { name: /tasks app/i })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: /create a workspace/i })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: /list of workspaces:/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument();
        expect(screen.getByText('This is workspace 0')).toBeInTheDocument();
        expect(screen.getByText('This is workspace 4')).toBeInTheDocument();
    });
});
