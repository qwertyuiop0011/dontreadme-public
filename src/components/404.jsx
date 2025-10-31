import { useNavigate } from 'react-router-dom';

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className='body'>
            <h1>There's nothing here...</h1>
            <button
                className="goback"
                onClick={() => navigate('/home')}
            >Click here to go back</button>
        </div>
    );
}