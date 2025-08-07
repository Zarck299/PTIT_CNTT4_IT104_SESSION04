function handleUnionType(value: string | number): void {
    if (typeof value === 'string') {
        console.log(`${value.length} ki tu`);
    }
    if (typeof value === 'number') {
        if (value % 2 == 0) {
            console.log(`Day la so chan`);
        }
        else{
            console.log(`Day la so le`);
        }
    }
}
handleUnionType(10);
handleUnionType(7);