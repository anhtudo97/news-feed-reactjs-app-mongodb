import { useState } from 'react';
import _ from 'lodash';
import FormPostStatus from './components/FormPostStatus';
import Status from './components/Status';
import type { CommentItem, ListCommentsEntry, StatusItem } from './types';

function App() {
	const [listStatus, setListStatus] = useState<StatusItem[]>([
		{
			author: '',
			title: '',
			content: '',
		},
	]);
	const [isNews, setIsNews] = useState(false);
	const [listComments, setListComments] = useState<ListCommentsEntry[]>([
		{
			statusAuthor: '',
			listComment: [
				{
					commnetAuthor: '',
					commentContent: '',
				},
			],
		},
	]);
	const [numberList, setNumberList] = useState(0);

	const updateListComment = (statusAuthor: string) => {
		const nextNumberList = numberList + 1;
		const item: ListCommentsEntry = { statusAuthor };
		item['listComment' + nextNumberList] = [];

		setListComments([...listComments, item]);
		setNumberList(nextNumberList);
	};

	const newStatus = () => {
		setIsNews(true);
	};

	const addStatus = (status: StatusItem) => {
		setListStatus([...listStatus, status]);
	};

	const addComment = (statusAuthor: string, comment: CommentItem) => {
		const index = _.findIndex(listComments, e => e.statusAuthor === statusAuthor);

		if (index !== -1) {
			const key = 'listComment' + index;
			const nextListComments = [...listComments];
			nextListComments[index] = {
				...nextListComments[index],
				[key]: [...(nextListComments[index][key] as CommentItem[]), comment],
			};

			setListComments(nextListComments);
		}
	};

	return (
		<div className="wrapper center padding-40">
			<FormPostStatus
				addStatus={addStatus}
				newStatus={newStatus}
				listComments={listComments}
				updateListComment={updateListComment}
			/>
			<Status listStatus={listStatus} listComments={listComments} isNews={isNews} addComment={addComment} />
		</div>
	);
}

export default App;
