import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { submitPipeline } from './submit';
import "./index.css";



function App() {
  return (
    <div>
      <PipelineToolbar />
      <PipelineUI />
      <button className="submit-btn" onClick={submitPipeline}>
  Submit Pipeline
</button>


    </div>
  );
}

export default App;
