import './LoadingSpinner.css';

// The "props" this component accepts. 
type LoadingSpinnerProps = {
    message?: string;
};


function LoadingSpinner({ message =  "Loading..." }: LoadingSpinnerProps) {
    return (
        <div className="spinner-wrapper" role="status"> 
            <div className="spinner" aria-hidden="true"></div>
            <span>{message}</span>
        </div>
    );
}

export default LoadingSpinner;