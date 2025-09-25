import { useNavigate } from "react-router-dom";
import styles from "./PrintPage.module.css";
import { IoArrowBackCircle } from "react-icons/io5";

function Print() {
	const navigate = useNavigate();
	return (
		<div className={styles.container}>
			<button
				className={styles.backButton}
				onClick={() => {
					setTimeout(() => navigate("/"), 150);
				}}
			>
				<IoArrowBackCircle /> <span>Back to Home</span>
			</button>
			- Print Page -
		</div>
	);
}

export default Print;
