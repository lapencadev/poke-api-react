import Search from "../Components/search/Search"
import React from 'react';
import App from '../App';

const AppRouter = () => {
    return (
        <Router>
            <Routes>
            <Route path="/" element={<App />} />
            <Route path="/search" element={<Search />} />

            </Routes>
        </Router>
    )
};

export default AppRouter;