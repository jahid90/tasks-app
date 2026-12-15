import { render, screen } from '@testing-library/react';
import Workspace from './Workspace';
import Workspaces from './Workspaces';

describe('Workspace', () => {
    test('renders workspace with provided id', () => {
        render(<Workspace id={42} />);
        expect(screen.getByText('This is workspace 42')).toBeInTheDocument();
    });
});

describe('Workspaces', () => {
    test('renders heading and five workspace items', () => {
        render(<Workspaces />);

        expect(screen.getByRole('heading', { name: /list of workspaces:/i })).toBeInTheDocument();
        for (let i = 0; i < 5; i += 1) {
            expect(screen.getByText(`This is workspace ${i}`)).toBeInTheDocument();
        }
    });
});
