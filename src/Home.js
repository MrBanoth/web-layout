import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFile, faUser, faCoffee, faHeart } from '@fortawesome/free-solid-svg-icons'; // ✅ import multiple icons

function Home() {
    return (
        <div className="container">
            <div className="row">
                <div className="col text-center">
                    <h1>Icons</h1>

                    <h2 className="mt-4 text-warning">
                        explore File <FontAwesomeIcon icon={faFile} size="lg" />
                    </h2>

                    <p className="mt-3 text-primary">
                        User Icon <FontAwesomeIcon icon={faUser} size="2x" />
                    </p>

                    <p className="mt-3 text-success">
                        Coffee Break <FontAwesomeIcon icon={faCoffee} size="3x" />
                    </p>

                    <p className="mt-3 text-danger">
                        Love This <FontAwesomeIcon icon={faHeart} size="4x" />
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Home;
