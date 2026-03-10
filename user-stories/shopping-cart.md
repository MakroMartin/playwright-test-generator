# User Story: Shopping Cart

## Story

**As a** customer  
**I want to** add products to my shopping cart  
**So that** I can purchase multiple items at once

## Acceptance Criteria

### Scenario 1: Add Item to Cart

- **Given** I am on a product page
- **When** I click the "Add to Cart" button
- **Then** the item should be added to my cart
- **And** the cart counter should increase by 1
- **And** I should see a confirmation message

### Scenario 2: Update Quantity

- **Given** I have items in my cart
- **When** I change the quantity of an item
- **Then** the item quantity should update
- **And** the total price should recalculate

### Scenario 3: Remove Item

- **Given** I have items in my cart
- **When** I click the remove button on an item
- **Then** the item should be removed from the cart
- **And** the cart counter should decrease

### Scenario 4: Empty Cart

- **Given** I have items in my cart
- **When** I click "Empty Cart"
- **Then** all items should be removed
- **And** I should see "Your cart is empty" message

### Scenario 5: Proceed to Checkout

- **Given** I have items in my cart
- **When** I click "Proceed to Checkout"
- **Then** I should be taken to the checkout page
- **And** my cart items should be displayed

## UI Elements

- Add to cart button (data-testid="add-to-cart")
- Cart icon with counter (data-testid="cart-icon")
- Cart sidebar/modal (data-testid="cart-sidebar")
- Quantity selector (data-testid="quantity-input")
- Remove item button (data-testid="remove-item")
- Checkout button (data-testid="checkout-button")
- Cart total (data-testid="cart-total")

## Test Data

- Product 1: Widget A - $29.99
- Product 2: Widget B - $49.99
- Product 3: Widget C - $19.99
