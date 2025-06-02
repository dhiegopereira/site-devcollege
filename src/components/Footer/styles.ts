import styled from 'styled-components';

export const FooterContent = styled.footer`
  width: 100%;
  background-color: #000000;
  display: flex;
  justify-content: center;
  color: #FFFFFF;

  .footer-container {
    width: 1920px;
    padding: 65px 300px 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .logo-section {
      height: 200px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;

      img {
        width: 312px;
      }

      p {
        font-size: 18px;
      }
    }

    .quick-links-section {
      height: 200px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;

      .quick-links-content {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;

        h5, p, a {
          font-size: 18px;
        }

        nav {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-decoration: underline;

          a {
            color: #4066FF;
          }
        }
      }

      p {
        font-size: 18px;
      }
    }

    .contact-section {
      height: 200px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;

      h5, p {
        font-size: 18px;
      }

      p a {
        font-size: 18px;
        color: #4066FF;
      }
    }
  }

  @media(max-width: 1500px) {
    width: 100%;

    .footer-container {
      width: 100%;
      padding: 10px;

      .logo-section {
        height: 200px;

        img {
          width: 250px;
        }

        p {
          font-size: 16px;
        }
      }

      .quick-links-section {
        height: 200px;

        .quick-links-content {    

          h5, p, a {
            font-size: 16px;
          }
        }

        p {
          font-size: 16px;
        }
      }

      .contact-section {
        h5, p {
          font-size: 16px;
        }

        p > a {
          font-size: 16px;
          color: #4066FF;
        }
      }
    } 
  }
 @media(max-width: 900px) { 

    .footer-container {    
      flex-direction: column-reverse;
      justify-content: center;
      align-items: center;
      .logo-section {
        display: none;
      }

      .quick-links-section {
        width: 100%;
        height:40px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        text-align: center;

        .quick-links-content {
          display: none;
        }

        p {
          font-size: 14px;
        }
      }

      .contact-section {
        padding-top: 20px;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;

        h5, p {
          font-size: 18px;
        }

        p a {
          font-size: 18px;
          color: #4066FF;
        }
      }
    }
  }
`;

export const ScrollToTopButton = styled.button`
  background-color: #4066FF;
  font-size: 20px;
  color: #FFFFFF;
  width: 53px;
  height: 50px;
  border: 5px solid white;
  border-radius: 50%;
  cursor: pointer;
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: none;  
`;