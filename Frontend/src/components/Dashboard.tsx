export default function Dashboard({ emotion, fall }: any) {
  return (
    <div className="mt-6 p-4 bg-white shadow rounded-lg w-80">
      <h2 className="text-xl font-bold mb-4">AI Monitoring Status</h2>

      <div>
        <p><strong>Emotion:</strong> {emotion}</p>
        <p><strong>Fall Status:</strong> {fall}</p>
      </div>
    </div>
  );
}
