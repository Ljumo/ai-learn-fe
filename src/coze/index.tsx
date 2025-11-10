import { useCallback, useEffect, useState } from "react";
import config from "./config";
import "./index.less";

function CozePage() {
	const [data, setData] = useState<string>('thinking...');

	const getData = useCallback(async () => {
		const response = await fetch(config.endpoint, {
			method: 'POST',
			headers: config.headers,
			body: JSON.stringify(config.payload)
		});

		const data = await response.json();
		setData(data.messages[0].content);

	}, [])

	useEffect(() => {
		getData()
	}, [getData])

	return (
		<div className="container">
			<h1>Hello Deepseek!</h1>
			<div id="reply">{data}</div>
		</div>
	);
}

export default CozePage;
