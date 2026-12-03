var a=[2,6,9,15], b=[1,4,10,12,18], merged=[], i=0, j=0;
while(i<a.length && j<b.length){ if(a[i]<=b[j]) merged[merged.length]=a[i++]; else merged[merged.length]=b[j++]; }
while(i<a.length) merged[merged.length]=a[i++]; while(j<b.length) merged[merged.length]=b[j++];
console.log(merged);
