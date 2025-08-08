import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import UserLayout from './Component/Layout/UserLayout';
import Home from './Component/Pages/Home';
import PrivateRoute from './Component/Auth/PrivateRoute';
import Createblog from './Component/Pages/Createblog';
import Blogpost from './Component/Pages/Blogpost';
import ProfileLayout from './Component/Layout/ProfileLayout';
import UserPost from './Component/Pages/UserPost';
import Viewers from './Component/Pages/viewers';
import Comment from './Component/Pages/Comment';
import UpdatePost from './Component/Pages/UpdatePost';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route
              index
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="Createblog"
              element={
                <PrivateRoute>
                  <Createblog />
                </PrivateRoute>
              }
            />
            <Route
              path="Blogpost"
              element={
                <PrivateRoute>
                  <Blogpost />
                </PrivateRoute>
              }
            />
          </Route>

          <Route
            path="/profile/"
            element={
              <PrivateRoute>
                <ProfileLayout />
              </PrivateRoute>
            }
          >
            <Route
              path="allpost"
              element={
                <PrivateRoute>
                  <UserPost />
                </PrivateRoute>
              }
            />
            <Route
              path="update"
              element={
                <PrivateRoute>
                  <UpdatePost />
                </PrivateRoute>
              }
            />
            <Route
              path="Createblog"
              element={
                <PrivateRoute>
                  <Createblog />
                </PrivateRoute>
              }
            />
            <Route
              path="allcomments"
              element={
                <PrivateRoute>
                  <Comment />
                </PrivateRoute>
              }
            />
            <Route
              path="allviewers"
              element={
                <PrivateRoute>
                  <Viewers />
                </PrivateRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>

      {/* Toast container */}
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
}

export default App;
