var matrix=[[2,4,6],[1,3,5],[7,8,9]], diagonal=0, rowSums=[], colSums=[0,0,0];
for(var r=0;r<3;r++){ var row=0; for(var c=0;c<3;c++){ row+=matrix[r][c]; colSums[c]+=matrix[r][c]; if(r===c) diagonal+=matrix[r][c]; } rowSums[r]=row; }
console.log("Row sums:",rowSums,"Column sums:",colSums,"Main diagonal:",diagonal);
