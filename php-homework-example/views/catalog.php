<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Parts Catalog</title><link rel="stylesheet" href="../css/catalog.css"></head>
<body><h1>Parts Catalog</h1>
<form action="../controllers/products.php" method="get">
<label>Product ID <input type="number" name="id" min="1" required></label> <button>Find product</button>
</form>
<button id="all" type="button">Show all products</button>
<p role="status"></p><ul></ul><script src="../js/catalog.js" defer></script></body></html>
