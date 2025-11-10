import { useCallback, useEffect, useState } from "react";
import config from "./config";
import "./index.less";

function DeepSeekPage() {

	const [data, setData] = useState<string>('thinking...');

	const getData = useCallback(async () => {
		const response = await fetch(config.endpoint, {
			method: 'POST',
			headers: config.headers,
			body: JSON.stringify(config.payload)
		});

		const data = await response.json();
		setData(data.choices[0].message.content);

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

export default DeepSeekPage;
