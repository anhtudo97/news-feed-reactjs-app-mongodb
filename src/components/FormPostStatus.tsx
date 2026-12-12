import { useRef, type FormEvent } from 'react';
import axios from 'axios';
import type { ListCommentsEntry, StatusItem } from '../types';

interface FormPostStatusProps {
	addStatus: (status: StatusItem) => void;
	newStatus: () => void;
	updateListComment: (statusAuthor: string) => void;
	listComments: ListCommentsEntry[];
}

function FormPostStatus({ addStatus, newStatus, updateListComment }: FormPostStatusProps) {
	const authorRef = useRef<HTMLInputElement>(null);
	const titleRef = useRef<HTMLInputElement>(null);
	const contentRef = useRef<HTMLTextAreaElement>(null);

	const onHandleSubmit = (ev: FormEvent<HTMLFormElement>) => {
		ev.preventDefault();

		const author = authorRef.current?.value ?? '';
		const title = titleRef.current?.value ?? '';
		const content = contentRef.current?.value ?? '';

		const status: StatusItem = { author, title, content };
		addStatus(status);
		newStatus();
		updateListComment(author);

		// call api to save to database
		axios
			.post('/status', {
				author,
				title,
				content,
			})
			.then(res => {
				console.log('res' + res);
				console.log('data' + res.data);
			});

		// Set default is empty for form
		if (authorRef.current) authorRef.current.value = '';
		if (titleRef.current) titleRef.current.value = '';
		if (contentRef.current) contentRef.current.value = '';
	};

	return (
		<div className="white shadow padding-10 margin-bottom">
			<form className="form xl relative" onSubmit={onHandleSubmit}>
				<div className="col-1 col-persist -margin ava">
					<img
						className="pull-left width-100 round"
						src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/245018/profile/profile-80.jpg"
						alt=""
					/>
				</div>
				<div className="col-11 col-persist gutter-h-10 padding-top-5 -margin">
					<input type="text" placeholder="Name" ref={authorRef} />
				</div>
				<p className="formStatus--name" id="name">
					<input type="text" placeholder="Title" ref={titleRef} />
				</p>

				<div className="col-10 col-persist padding-top-5 -margin">
					<textarea placeholder="What's new?" ref={contentRef} />
				</div>
				<div className="col-2 col-persist">
					<button type="submit" className="btn ml--15">
						POST
					</button>
				</div>
			</form>
		</div>
	);
}

export default FormPostStatus;
