import { useRef, type FormEvent } from 'react';
import axios from 'axios';
import type { CommentItem, ListCommentsEntry } from '../types';

interface FormPostCommentProps {
	addComment: (statusAuthor: string, comment: CommentItem) => void;
	statusAuthor: string;
	listComments: ListCommentsEntry[];
}

function FormPostComment({ addComment, statusAuthor }: FormPostCommentProps) {
	const commentAuthorRef = useRef<HTMLInputElement>(null);
	const commentContentRef = useRef<HTMLTextAreaElement>(null);

	const onHandleSubmit = (ev: FormEvent<HTMLFormElement>) => {
		ev.preventDefault();

		// get data from input form
		const commnetAuthor = commentAuthorRef.current?.value ?? '';
		const commentContent = commentContentRef.current?.value ?? '';

		const comment: CommentItem = {
			commnetAuthor,
			commentContent,
		};

		console.log('formpost');
		addComment(statusAuthor, comment);

		// call api to save to database
		axios
			.post('/Comments', {
				statusAuthor,
				comment,
			})
			.then(res => {
				console.log(res);
				console.log(res.data);
			});

		// set default is empty for input form
		if (commentAuthorRef.current) commentAuthorRef.current.value = '';
		if (commentContentRef.current) commentContentRef.current.value = '';
	};

	return (
		<div className="comments">
			{/* Your comment */}
			<div className="comment-wrap">
				<div className="photo">
					<div className="avatar image" />
				</div>
				<div className="comment-block">
					<form action="" onSubmit={onHandleSubmit}>
						<div className="col-10 col-persist padding-top-5 -margin">
							<input name="name" type="text" placeholder="Name" id="name" ref={commentAuthorRef} />
						</div>
						<div className="col-2 col-persist pt--size">
							<button type="submit" className="btn ml--15">
								POST
							</button>
						</div>
						<p className="formComment--name">
							<textarea cols={30} rows={3} placeholder="Add comment..." ref={commentContentRef} />
						</p>
					</form>
				</div>
			</div>
		</div>
	);
}

export default FormPostComment;
