import MeasurementForm from '../components/MeasurementForm';

export default function LogPage({ cardClass, profile, onSave }) {
  return <section className={`${cardClass} p-5`}><h2 className="mb-3 text-2xl font-bold">Log Measurement</h2><MeasurementForm profile={profile} onSubmit={onSave} /></section>;
}
