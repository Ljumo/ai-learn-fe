import { useCallback, useEffect, useRef, useState } from "react";
import config from "./config";
import "./index.less";
import { Button, Checkbox, Form, Input, Radio } from "antd";
import { SearchOutlined } from "@ant-design/icons";

function StreamPage() {
	const [form] = Form.useForm();
	const [answer, setAnswer] = useState('');
	const [stream, setStream] = useState(false);

	const getData = useCallback(async (values: { question: string }) => {
		console.log(values)
		setAnswer('思考中...');
		const response = await fetch(config.endpoint, {
			method: 'POST',
			headers: config.headers,
			body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: values.question }], stream: stream, })
		})

		if (stream) {
			setAnswer('');
			const reader = response.body?.getReader();
			if (!reader) {
				return;
			}
			const decoder = new TextDecoder();
			let done = false;
			let buffer = ''
			while (!done) {
				const { value, done: doneReading } = await reader.read();
				done = doneReading;
				const chunkValue = buffer + decoder.decode(value);
				buffer = ''
				const lines = chunkValue.split('\n').filter((line) => line.startsWith('data: '))
				for (const line of lines) {
					const incoming = line.slice(6);
					if (incoming === '[DONE]') {
						done = true;
						break;
					}
					try {
						const data = JSON.parse(incoming);
						const delta = data.choices[0].delta.content;
						if (delta) {
							setAnswer((prev) => prev + delta);
						}
					} catch (ex) {
						buffer += `data: ${incoming}`
					}
				}
			}
		} else {
			const data = await response.json();
			setAnswer(data.choices[0].message.content);
		}


	}, [answer, stream])

	useEffect(() => {
		getData({ question: '你好', })
	}, [])




	return (
		<div className="container">
			<h1>Hello Deepseek!</h1>
			<Form layout='inline' form={form} onFinish={
				getData
			}>
				<Form.Item name='question'>
					<Input.TextArea
						style={{ width: 600 }}
						placeholder="请输入"
					/>
				</Form.Item>
				<div>
					<Button icon={<SearchOutlined />} type="primary" htmlType="submit" onClick={() => form.submit()} style={{ height: '100%' }} />
				</div>
			</Form>
			<div>
				<Checkbox value={stream} onChange={(e) => setStream(e.target.checked)}>是否开启流模式</Checkbox>
			</div>
			<div id="reply">{answer}</div>
		</div>
	);
}

export default StreamPage;
