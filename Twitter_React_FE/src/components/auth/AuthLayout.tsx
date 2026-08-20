import { Outlet } from 'react-router';

export const AuthLayout = () => {
    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
            <Outlet />
        </div>
    );
};