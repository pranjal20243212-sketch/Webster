import React from 'react'
import Navbar from '../components/Navbar';

function Helpdesk() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
      });
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({    
            ...prevData,
            [name]: value
        }));
      }
        const handleSubmit = (e) => {
        e.preventDefault();
        // Here you can handle form submission, e.g., send data to a server
        console.log('Form submitted:', formData);
        // Reset form
        setFormData({ name: '', email: '', message: '' });
        }

  return (
    <>
    <Navbar />
    <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Contact Support</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Support Info */}
      <div className="max-w-3xl mx-auto text-center mt-10">
        <p className="text-gray-700">
          Email: <a href="mailto:support@example.com" className="text-blue-600">support@nikhils.space</a>
        </p>
        <p className="text-gray-700"> Phone: +91-9667446393</p>
      </div>


    </>
  )
}

export default Helpdesk