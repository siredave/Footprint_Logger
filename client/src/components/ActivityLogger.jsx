import { useState } from 'react';
import api from '../services/api';

const ActivityLogger = ({ onActivityAdded }) => {
  const [formData, setFormData] = useState({
    activityName: '',
    category: 'Transport',
    co2Value: ''
  });

  const { activityName, category, co2Value } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/activities', {
        activityName,
        category,
        co2Value: Number(co2Value)
      });
      onActivityAdded();
      setFormData({ activityName: '', category: 'Transport', co2Value: '' });
    } catch (err) {
      console.error(err);
      alert('Error adding activity');
    }
  };

  return (
    <div className="card-container" style={{ background: 'var(--surface)' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>Log New Activity</h3>
      
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Activity Name (e.g. Drove to work)"
          name="activityName"
          value={activityName}
          onChange={onChange}
          required
          className="input-field"
          style={{ marginBottom: 0 }}
        />
        
        <select
          name="category"
          value={category}
          onChange={onChange}
          className="input-field"
          style={{ marginBottom: 0 }}
        >
          <option value="Transport">Transport</option>
          <option value="Food">Food</option>
          <option value="Energy">Energy</option>
          <option value="Other">Other</option>
        </select>
        
        <input
          type="number"
          placeholder="Estimated CO₂ (kg)"
          name="co2Value"
          value={co2Value}
          onChange={onChange}
          required
          className="input-field"
          style={{ marginBottom: 0 }}
        />
        
        <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
          Add Activity
        </button>
      </form>
    </div>
  );
};

export default ActivityLogger;
