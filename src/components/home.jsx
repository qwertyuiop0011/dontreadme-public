import { useState } from 'react';
import { responseFetcher } from '../scripts/fetcher.js';

export default function Home() {
    const [content, setContent] = useState('');
    const handleContentChange = (event) => setContent(event.target.value);

    const [response, setResponse] = useState('');

    const handleContentSubmit = async (content) => {
        setResponse('Loading...');
        try {
            const result = await responseFetcher(content);
            setResponse(result);
            setContent('');
        } catch (error) {
            setResponse('Error fetching response. Please try again.');
        }
    }

    return (
        <div className='body'>
            <h1>DontREADME</h1>
            <h2>Let us read it for you.</h2>
            <div className='wrapper'>
                <div className='wrappertwo'>
                    <textarea
                        type='text'
                        placeholder='Copy and paste your Terms of Service here'
                        value={content}
                        onChange={handleContentChange}
                    ></textarea>
                    <button
                        className='summarizer'
                        onClick={() => handleContentSubmit(content)}
                    >Summarize</button>
                </div>
                <div className='console'>
                    {response && <pre>{response}</pre>}
                </div>
            </div>
            {/* <footer>Powered by Gemini Summarizer API</footer> */}
        </div>
    );
}