// PART 2 (Convert String to an Array of Arrays):
const csv =
	'ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26';

let arr = csv.split('\n');
let res = [];

for (let row of arr) {
	res.push(row.split(','));
}
// console.log(res);

// PART 3 (Convert Array of Arrays to Array of Objects):
let arrObjs = [];
let keys = res[0];

for (let i = 1; i < res.length; i++) {
	let obj = {};
	for (let j = 0; j < res[i].length; j++) {
		obj[keys[j].toLowerCase()] = res[i][j];
	}

	arrObjs.push(obj);
}

// console.log(arrObjs);

// PART 4 (Remove/Add Data and Find Average of Age Group):
arrObjs.pop();
let objData = { id: '48', name: 'Barry', occupation: 'Runner', age: '25' };
arrObjs.splice(1, 0, objData);
let objData2 = { id: '7', name: 'Bilbo', occupation: 'None', age: '111' };
arrObjs.push(objData2);

let sum = 0;
for (let obj of arrObjs) {
	sum += Number(obj.age);
}
let avg = sum / arrObjs.length;
// console.log(avg);

// PART 5 (Convert Array of Objects Back to CSV String):

let titles = Object.keys(arrObjs[0]);
let strKeys = [];
for (let title of titles) {
	if (title === 'id') {
		strKeys.push(title.toUpperCase());
	} else {
		strKeys.push(title[0].toUpperCase() + title.slice(1));
	}
}
let len = strKeys.length;

for (let i = 0; i < arrObjs.length; i++) {
	strKeys.push(Object.values(arrObjs[i]));
}
strKeys = strKeys.flat();

let res5 = '';
for (let i = 0; i < strKeys.length; i++) {
	if (i !== 0 && i % len === 0) res5 += '\\n';
	res5 += strKeys[i];
	if ((i + 1) % len !== 0) res5 += ',';
}

console.log(res5);
