import { Accordion as BootstrapAccordion } from 'react-bootstrap';

const Accordion = ({
  items = [],
  defaultActiveKey,
  className = "",
  accordionStyle = {},
  alwaysOpen = false,
  flush = false,
  onSelect,
  // Allow direct children for full customization
  children
}) => {
  // If children are provided, render them directly (for full customization)
  if (children) {
    return (
      <BootstrapAccordion
        defaultActiveKey={defaultActiveKey}
        className={className}
        style={accordionStyle}
        alwaysOpen={alwaysOpen}
        flush={flush}
        onSelect={onSelect}
      >
        {children}
      </BootstrapAccordion>
    );
  }

  // Otherwise, render items from the items array
  return (
    <BootstrapAccordion
      defaultActiveKey={defaultActiveKey}
      className={className}
      style={accordionStyle}
      alwaysOpen={alwaysOpen}
      flush={flush}
      onSelect={onSelect}
    >
      {items.map((item, index) => {
        const eventKey = item.eventKey || item.key || `item-${index}`;
        const ItemComponent = item.component || BootstrapAccordion.Item;
        const HeaderComponent = item.headerComponent || BootstrapAccordion.Header;
        const BodyComponent = item.bodyComponent || BootstrapAccordion.Body;

        return (
          <ItemComponent key={eventKey} eventKey={eventKey} {...(item.itemProps || {})}>
            <HeaderComponent {...(item.headerProps || {})}>
              {item.header || item.title || `Item ${index + 1}`}
            </HeaderComponent>
            <BodyComponent {...(item.bodyProps || {})}>
              {item.body || item.content || item.children || null}
            </BodyComponent>
          </ItemComponent>
        );
      })}
    </BootstrapAccordion>
  );
};

export default Accordion;

