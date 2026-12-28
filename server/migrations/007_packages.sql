-- Package sizes agreed with the owner on 28 December 2026. Prices stay the same.
update plans set leads=5,  free_sales=5  where code='starter';
update plans set leads=10, free_sales=10 where code='small';
update plans set leads=15, free_sales=20 where code='professional';
update plans set leads=25, free_sales=35 where code='enterprise';
