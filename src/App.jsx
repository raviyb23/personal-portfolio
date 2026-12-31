
import { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import AppLayout from './app/AppLayout';
import ScrollToTop from './app/ScrollToTop';
import { appRoutes } from './app/routes';

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <AppLayout>
                <Suspense fallback={null}>
                    <Routes>
                        {appRoutes.map((route) => {
                            const RouteElement = route.element;

                            return (
                                <Route
                                    key={route.path}
                                    path={route.path}
                                    element={<RouteElement />}
                                />
                            );
                        })}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </AppLayout>
        </BrowserRouter>
    );
}

export default App;
