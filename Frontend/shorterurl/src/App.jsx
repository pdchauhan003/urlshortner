import React,{useState} from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [url, setUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');

  const handleShortenUrl = async () => {
    try{
      const res=await axios.post('http://localhost:1313/shortUrl',{urlOrignal:url});
      setShortenedUrl(res.data.shortUrll);
    }
    catch(error){
      console.error('Error shortening URL:', error);
      alert('Failed to shorten URL. Please try again.');
    }
  }
  return (
    <>
      <div className="text-center items-center h-screen mt-10">
        <input type="text" placeholder="Enter URL here" value={url} onChange={(e) => setUrl(e.target.value)} className='border-2'/>
        <button onClick={handleShortenUrl} className='border-2 ml-2 rounded-2xl bg-blue-500 px-3'>click</button>
        <br/>
        <button className='font-extrabold my-10 '>Shorten URL</button>
        {/* <table className='mx-auto border-2' rules='all'>
          <thead>
            <tr>
              <th>Original URL</th>
              <th>Shortened URL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{url}</td>
              <td><a href={shortenedUrl} target="_blank">{shortenedUrl}</a></td>
            </tr>
          </tbody>
        </table> */}

        <div className=''>
          <p className='font-bold'>Original URL: {url}</p>
          <p className='font-bold'>Shortened URL: <a href={shortenedUrl} target="_blank">{shortenedUrl}</a></p>
        </div>
      </div>
    </>
  )
}
export default App
