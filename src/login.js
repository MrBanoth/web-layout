import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';

function Login() {
   const goHome = () => {
        window.location.href = '/'; 
    };

    return (
        <div className='container'>
            <div className='row mt-5 justify-content-center text-center'>
                <div className='col-12 col-md-6 col-lg-12 bg-light p-4 rounded-3'>
                    <form className='text-center'>
                        <h3>col-12 col-md-6 col-lg-12 Assignment</h3>
                        <h3>Sign-Up</h3>
                        Username:<br />
                        <input type="text" name="username" required /><br />
                        Mobile:<br />
                        <input type="text" name="mobile" required /><br />
                        Password:<br />
                        <input type="password" name="password" required /><br />
                        <div>
                            <button className='btn btn-success mt-3 shadow-sm' type="submit">
                                Sign-Up <FontAwesomeIcon icon={faUser} />
                            </button>
                        </div>
                    </form>
                </div>
                <div className='col-12 col-md-6 col-lg-12 bg-light p-4 rounded-3'>
                    <form>
                        <h3>Login</h3>
                        Username:<br />
                        <input type="text" name="username" required /><br />
                        Password:<br />
                        <input type="password" name="password" required /><br />
                        <div>
                            <button type="submit" className='btn btn-success mt-3 shadow-sm'>
                                Login <FontAwesomeIcon icon={faUser} />
                            </button>
                        </div>
                    </form>
                   <button className='btn btn-warning mt-3 shadow-sm '  onClick={() => goHome()}>click for icons</button>
                </div>
            </div>
        </div>
    );
}

export default Login;
