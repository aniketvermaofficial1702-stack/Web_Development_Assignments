var matrix=[[1,2,3],[4,5,6]], transpose=[];
for(var c=0;c<matrix[0].length;c++){ transpose[c]=[]; for(var r=0;r<matrix.length;r++) transpose[c][r]=matrix[r][c]; }
console.log(transpose);
